import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import '../assets/Style/style.scss'

const AddUser = () => {

    let navigate = useNavigate()

    let [initial, setInitial] = useState({
        name: '',
        username: '',
        email: '',
        phone: '',
        website: '',
        company: {
            name: '',
            catchPhrase: '',
            bs: ''
        },
        address: {
            suite: '',
            street: '',
            city: '',
            zipcode: ''
        }
    })

    let handelInput = (e) => {
        let { name, value } = e.target

        if (['companyName', 'catchPhrase', 'bs'].includes(name)) {
            let key = name === 'companyName' ? 'name' : name

            setInitial({
                ...initial,
                company: {
                    ...initial.company,
                    [key]: value
                }
            })
        }
        else if (['suite', 'street', 'city', 'zipcode'].includes(name)) {
            setInitial({
                ...initial,
                address: {
                    ...initial.address,
                    [name]: value
                }
            })
        }
        else {
            setInitial({
                ...initial,
                [name]: value
            })
        }
    }

    let handelSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post(' https://company-dashboard-bo2l.onrender.com/details', initial)

            toast.success('User Added Successfully', { autoClose: 1500 })

        }
        catch (error) {
            toast.error('Failed to Add User')
        }
    }

    return (
        <div className="add-user">

            <div className="container">

                <h1>Add New User</h1>

                <form onSubmit={handelSubmit}>

                    <input name="name" placeholder="Full Name" onChange={handelInput} required />

                    <input name="username" placeholder="Username" onChange={handelInput} required />

                    <input name="email" type="email" placeholder="Email" onChange={handelInput} required />

                    <input name="phone" placeholder="Phone" onChange={handelInput} />

                    <input name="website" placeholder="Website" onChange={handelInput} />

                    <input name="companyName" placeholder="Company Name" onChange={handelInput} required />

                    <input name="catchPhrase" placeholder="Company Catch Phrase" onChange={handelInput} />

                    <input name="bs" placeholder="Company Business" onChange={handelInput} />

                    <input name="suite" placeholder="Suite" onChange={handelInput} />

                    <input name="street" placeholder="Street" onChange={handelInput} />

                    <input name="city" placeholder="City" onChange={handelInput} />

                    <input name="zipcode" placeholder="Zipcode" onChange={handelInput} />

                    <button type="submit">Add User</button>

                </form>

            </div>

        </div>
    )
}

export default AddUser