import { WebSocketServer, WebSocket } from "ws";
import { JWT_SECRET } from "@repo/backend-common/config";
import { prisma } from "@repo/database";
import { jwtVerify } from "jose";
const wss = new WebSocketServer({ port: 8080 });

console.log("web socket server sucesfully started on port 8080");
async function checkUser(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);

    if (!payload.userId || typeof payload.userId !== "string") {
      return null;
    }

    return payload.userId;
  } catch {
    return null;
  }
}

interface User {
  userId: string;
  rooms: string[];
  ws: WebSocket;
}

const users: User[] = [];

wss.on("connection", async function connection(ws, request) {
  const url = request.url;
  if (!url) {
    return "no request url found!";
  }
  const queryParams = new URLSearchParams(url.split("?")[1]);
  const token = queryParams.get("token") ?? " ";
  console.log("token on ws ", token);
  const userId = await checkUser(token);
  if (!userId) {
    ws.close();
    return;
  }

  users.push({
    userId,
    rooms: [],
    ws,
  });

  ws.on("close", () => {
    const idx = users.findIndex((u) => u.ws === ws);
    if (idx !== -1) {
      users.splice(idx, 1);
    }
  });

  ws.on("message", async (data) => {
    try {
      const ParsedData = JSON.parse(data as unknown as string);
    if (ParsedData.type === "join_room") {
      // basically find the user whose socket is matching
      const user = users.find((u) => u.ws === ws);
      // push the roomid to that user's room id aray
      user?.rooms.push(ParsedData.roomId);
    }
    if (ParsedData.type === "leave_room") {
      // basically find the user whose socket is matching
      const user = users.find((x) => x.ws === ws);
      if (!user) {
        return;
      }

      user.rooms = user.rooms.filter((roomid) => roomid !== ParsedData.roomId);
    }
    if (ParsedData.type === "draw") {
      const roomIdStr: string = ParsedData.roomId; // rooms[] stores strings
      const roomId = parseInt(roomIdStr, 10); // Prisma expects Int
      const message = ParsedData.message;
      const shapeName = ParsedData.shape;
      // Optional client-generated temporary id used to match the ack back to
      // the exact Fabric object without relying on JSON comparison.
      const tempId: string | undefined = ParsedData.tempId;

      if (isNaN(roomId)) return;

      // persist the shape in db
      const createdShape = await prisma.shape.create({
        data: {
          roomId,
          userId,
          name: shapeName,
          data: message,
        },
      });

      // send the new shape id back to the sender so the client can stamp the object
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(
          JSON.stringify({
            type: "shape_created",
            shapeId: createdShape.id,
            tempId, // echo back so the client can find the correct Fabric object
            message,
          }),
        );
      }

      // broadcast to all OTHER users in this room (sender has optimistic update)
      users.forEach((user) => {
        if (
          user.rooms.includes(roomIdStr) &&
          user.ws !== ws &&
          user.ws.readyState === WebSocket.OPEN
        ) {
          user.ws.send(
            JSON.stringify({
              type: "draw",
              shapeId: createdShape.id,
              message,
              shape: shapeName,
              userId,
              roomId: roomIdStr,
            }),
          );
        }
      });
    }

    // updating here  so basically am mutatating a an existing shape record; no new row is created.

    if (ParsedData.type === "update") {
      const shapeId = parseInt(ParsedData.shapeId, 10);
      const message = ParsedData.message;
      const roomIdStr: string = ParsedData.roomId;
      const roomId = parseInt(roomIdStr, 10);

      if (isNaN(shapeId) || isNaN(roomId)) return;

      // Atomically update only if the shape still exists in this room
      const result = await prisma.shape.updateMany({
        where: {
          id: shapeId,
          roomId,
        },
        data: { data: message },
      });

      if (result.count === 0) return;

      // Ack the sender so they know the DB is in sync
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(
          JSON.stringify({
            type: "shape_updated",
            shapeId,
          }),
        );
      }

      // Broadcast the new state to every OTHER client in the room
      users.forEach((user) => {
        if (
          user.rooms.includes(roomIdStr) &&
          user.ws !== ws &&
          user.ws.readyState === WebSocket.OPEN
        ) {
          user.ws.send(
            JSON.stringify({
              type: "shape_updated",
              shapeId,
              message,
              roomId: roomIdStr,
            }),
          );
        }
      });
    }

    if (ParsedData.type === "delete") {
      const shapeId = parseInt(ParsedData.shapeId, 10);
      const roomIdStr: string = ParsedData.roomId;
      const roomId = parseInt(roomIdStr, 10);

      if (isNaN(shapeId) || isNaN(roomId)) return;

      // Atomically delete only if the shape exists in this room
      const result = await prisma.shape.deleteMany({
        where: { id: shapeId, roomId },
      });

      if (result.count === 0) return;

      // Broadcast deletion to all OTHER users in the room
      users.forEach((user) => {
        if (
          user.rooms.includes(roomIdStr) &&
          user.ws !== ws &&
          user.ws.readyState === WebSocket.OPEN
        ) {
          user.ws.send(
            JSON.stringify({
              type: "shape_deleted",
              shapeId,
              roomId: roomIdStr,
            }),
          );
        }
      });
    }
    } catch (err) {
      console.error("Error handling WebSocket message:", err);
    }
  });
});
