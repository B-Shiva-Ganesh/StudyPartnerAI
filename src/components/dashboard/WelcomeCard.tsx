import { useMaterialsStore } from "../../store/materialsStore";

export default function WelcomeCard() {
  const materialCount = useMaterialsStore((state) => state.materials.length);

  return (
    <div className="ai-card welcome-card">
      <h3>Welcome back</h3>
      <p>
        {materialCount === 0
          ? "Upload your first document to get an AI summary and start chatting with it."
          : `You have ${materialCount} material${materialCount === 1 ? "" : "s"} ready to study from this session.`}
      </p>
    </div>
  );
}
