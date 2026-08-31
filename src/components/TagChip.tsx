import { stringHue } from '../utils/format'

export default function TagChip({ tag, highlighted = false }: { tag: string; highlighted?: boolean }) {
  const hue = stringHue(tag)
  const style = highlighted
    ? { background: `hsl(${hue} 80% 45%)`, color: '#fff', borderColor: `hsl(${hue} 80% 55%)` }
    : { background: `hsl(${hue} 45% 18%)`, color: `hsl(${hue} 70% 80%)`, borderColor: `hsl(${hue} 45% 30%)` }
  return (
    <span className="tag-chip" style={style}>
      {tag}
    </span>
  )
}
