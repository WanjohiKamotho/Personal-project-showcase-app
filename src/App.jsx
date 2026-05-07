import React, {useState} from 'react'
import Header from './Components/Header'
import ProjectForm from './Components/ProjectForm'
import SearchBar from './Components/SearchBar'
import ProjectList from './Components/ProjectList'


function App(){

  const [projects, setProjects] = useState([])
  const [searchInfo, setSearchInfo] = useState('')

  function handleAddProject(newProject){
    setProjects(prev => [...prev, newProject])
  }

  function handleSearch(info){
    setSearchInfo(info)
  }

  const filteredProjects = projects.filter((project) =>{
    return project.title.toLowerCase().includes(searchInfo.toLowerCase())
  })

  return(
   <div className='App'>
    <Header />
    <ProjectForm addProject={handleAddProject} />
    <SearchBar onSearch ={handleSearch} />
    <ProjectList projects={filteredProjects} />
   </div>
  )
}

export default App;