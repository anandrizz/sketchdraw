import Whiteboard from "@/components/whiteboard/Whiteboard";
import ThemeToggle from "@/components/theme/ThemeToggle";

interface CanvasPageProps {
  params: Promise<{ roomId: string }>;
}

const CanvasPage = async ({ params }: CanvasPageProps) => {
  const { roomId } = await params;
  return (
    <div className="relative">
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Whiteboard roomId={roomId} />
    </div>
  );
};

export default CanvasPage;
