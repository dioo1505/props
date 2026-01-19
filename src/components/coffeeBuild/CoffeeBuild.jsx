const CoffeeBuild = ({ title, subtitle, coffee, icons }) => {
  return (
    <div className="coffee">
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="coffee_cards">
        {coffee.map((item, index) => {
          return (
            <div key={index} className="card">
              <img style={{ width: '200px' }} src={item.thumbnail} alt="img" />
              <h3>{item.title}</h3>
              <b>{item.price}</b>
            </div>
          );
        })}
      </div>
      <div className="icons">
        <ul>
          {icons.map((item,index)=>{
            return(
              <li key={index}>
                <a href="/">{item}</a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  );
};

export default CoffeeBuild;
