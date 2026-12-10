import axios from 'axios'
const baseurl = 'http://localhost:3001/persons'

// data to get GET

const getAll = () =>{
    const request = axios.get(baseurl)
    return request.then(response => response.data)
}


// data to POST

const create = (newObject) => {
    const request = axios.post(baseurl, newObject)
    return request.then(response=>response.data)}


// DELETE a person

const deletePerson = (id) =>{
    const request = axios.delete(`${baseurl}/${id}`)
    return request.then(response => response.data)
}


export default {getAll, create, deletePerson}