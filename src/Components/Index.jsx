import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Index = () => {

    let [apiData, setApiData] = useState([])
    let [search, setSearch] = useState('')

    let fetchApi = async () => {
        let response = await axios.get(` https://company-dashboard-bo2l.onrender.com/details`)
        setApiData(response.data)
    }

    useEffect(() => {
        fetchApi()
    }, [])

    // Search functionality
    useEffect(() => {

        let handleSearch = (e) => {
            setSearch(e.detail)
        }

        window.addEventListener('companySearch', handleSearch)

        return () => {
            window.removeEventListener('companySearch', handleSearch)
        }

    }, [])

    // Filtering company names
    let filteredData = apiData.filter((elem) => {
        return elem.company?.name?.toLowerCase().includes(search.toLowerCase())
    })

    let navigate = useNavigate()

    let userNav = (id) => {
        navigate(`/users/${id}`)
    }

    return (
        <div className='index-page'>

            {filteredData.map((elem, index) => {

                let { id } = elem
                let { name, catchPhrase, bs } = elem.company

                return (
                    <div className="container" key={index}>
                        <div className="box" onClick={() => { userNav(id) }}>

                            <p className='com-name'>{elem.company.name}</p>

                            <p className="catchPhrase">"{elem.company.catchPhrase}"</p>

                            <p className="bs">"{elem.company.bs}"</p>

                            <button onClick={() => { userNav(id) }}>View Users</button>

                        </div>
                    </div>
                )

            })}

            {filteredData.length === 0 && <h2>No Companies Found</h2>}

        </div>
    )

}

export default Index