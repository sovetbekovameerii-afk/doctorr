import scss from "./Search.module.scss"

interface Props {
  value: string
  onChange: (value: string) => void
}

const Search = ({ value, onChange }: Props) => {
  return (
    <input
      className={scss.search}
      placeholder="Врач издөө..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default Search