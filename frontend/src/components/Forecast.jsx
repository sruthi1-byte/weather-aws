function Forecast() {

const days=["Mon","Tue","Wed","Thu","Fri"];

return(

<div className="forecast">

{
days.map((day,index)=>(

<div className="day" key={index}>

<h3>{day}</h3>

<p>☀️</p>

<h4>30°C</h4>

</div>

))
}

</div>

);

}

export default Forecast;