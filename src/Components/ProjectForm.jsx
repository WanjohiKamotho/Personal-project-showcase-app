import React, {useState} from 'react'

function ProjectForm({addProject}){

    const [title, setTitle]= useState('')
    const [description, setDescription] = useState('')

function handleTitleChange(e){
    setTitle(e.target.value)
}

function handleDescriptionChange(e){
    setDescription(e.target.value)
}

function handleSubmit(e){
    e.preventDefault()


if (title.trim() == ""){
    return
}


const newProject = {
    id : Date.now(),
    title : title,
    description : description
}

 addProject(newProject)
 setTitle('')
 setDescription('')

}

    return(
        <div  className ="project-form">
            <h2>Add Project</h2>

          <form onSubmit={handleSubmit}>

            <label>Title:</label>
            <input 
              type="text" 
              placeholder='Project title'
              value={title}
              onChange={handleTitleChange}

            />

            <label>Description:</label>
            <textarea 
                  placeholder='Project description'
                  value={description}
                  onChange={handleDescriptionChange}
            />
            
            <button type='submit'>Add</button>
          </form>
        </div>
    )
}

export default ProjectForm;