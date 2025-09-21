import './index.css'

const CountryScroll = props => {
  const {countryDetails, onVisit} = props
  const {id, name, isVisited} = countryDetails

  const btnHandle = () => {
    onVisit(id)
  }

  return (
    <li className="scroll">
      <p>{name}</p>
      {isVisited ? (
        <p>Visited</p>
      ) : (
        <button onClick={btnHandle} className="btn">
          Visit
        </button>
      )}
    </li>
  )
}

export default CountryScroll
