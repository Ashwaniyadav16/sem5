import React from 'react'

const Update = () => {
  return (
    <div style={{border:'2px solid green', padding:'10px '}}>
        <h1 style={{color:'green'}}>Update user</h1>

        <form action="">
            <label htmlFor="">
                Student_Rollno:<input type='text'/>
            </label>

            <label htmlFor="">
                Student_Age:<input type ='text' />
            </label>
            <button>Save Data</button>
            
        </form>
    </div>
  )
}

export default Update