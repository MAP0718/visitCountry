import './index.css'

const VisitedCountry = props => {
  const {details, remove} = props
  const {imageUrl, name, id} = details

  const onRemove = () => {
    remove(id)
  }

  return (
    <li className="visited-item">
      <img src={imageUrl} alt="thumbnail" className="img" />
      <div className="flex">
        <p>{name}</p>
        <button className="remove" onClick={onRemove}>
          Remove
        </button>
      </div>
    </li>
  )
}

export default VisitedCountry
