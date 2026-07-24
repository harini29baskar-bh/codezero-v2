import { useFeedback } from "../context/FeedbackContext";

export default function Toasts() {
  const { toasts } = useFeedback();
  return (
    <div id="toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={"toast" + (t.tone !== "default" ? ` ${t.tone}` : "")}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}
