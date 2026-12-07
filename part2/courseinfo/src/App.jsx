const Header = ({name}) => {
  return <h2>{name}</h2>
}

const Part = ({part}) =>{
  return <p>{part.name} {part.exercises}</p>
}

const Content = ({parts}) => {
  return (
    <div>
      {parts.map(part => <Part key={part.id} part={part}/>)}
    </div>
  ) 
}

const Course = ({course}) => {
  const name = course.name
  const parts = course.parts
  const total = parts.reduce((sum,part) => sum + part.exercises,0) 
    return (
    <div>
       <Header name={name} />
       <Content parts={parts}/>
       <p> Total of {total} exercises</p>
    </div>
  )
}


const App = () => {
  const courses = [
    {
      id:1,
      name:"Half Stack application development",
      parts:[
        {name:"Fundamentals of React", exercises:10, id:1},
        {name:"Using props to pass data", exercises:7, id:2},
        {name:"State of a component", exercises:14, id:3},
        {name:"Redux", exercises:11, id:4},
    ]},     
    {
      id:2,
      name:"Node.js",
      parts:[
        {name:"Routing", exercises:3, id:1},
        {name:"Middlewares", exercises:7, id:2},  
    ]}
  ]
  return (
    <div>
      <h1>Web Development Curriculum</h1>
      {courses.map(course => <Course key={course.id} course={course}/>)}
    </div>
  ) 
}

export default App  