import { MdOutlineSchool, MdOutlineMusicNote, MdOutlineTheaters, MdOutlineBusinessCenter } from "react-icons/md";

const THEMES = {
  Workshop: { colors: ["#1d4ed8", "#38bdf8"], Icon: MdOutlineSchool },
  Music: { colors: ["#6d28d9", "#ec4899"], Icon: MdOutlineMusicNote },
  Culture: { colors: ["#b45309", "#fbbf24"], Icon: MdOutlineTheaters },
  Business: { colors: ["#0f766e", "#2dd4bf"], Icon: MdOutlineBusinessCenter },
};

/**
 * Event picture. Shows `image` when given, otherwise a coloured banner
 * based on the category (so the pages look good before real photos exist).
 */
export default function EventBanner({ category = "Workshop", image, height = 140, radius = 0, children }) {
  const theme = THEMES[category] || THEMES.Workshop;
  const { Icon } = theme;
  return (
    <div
      className="eh-banner"
      style={{
        height,
        borderRadius: radius,
        background: image ? `center / cover url(${image})` : `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`,
      }}
    >
      {!image && <Icon size={Math.min(64, height / 2)} color="rgba(255,255,255,.55)" />}
      {children}
    </div>
  );
}
