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

export default Course