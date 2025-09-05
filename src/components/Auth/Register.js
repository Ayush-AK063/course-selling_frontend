import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import defaultimage from '../../assets/images/default_avatar.jpg'
import { useDispatch } from 'react-redux'
import { register } from '../../redux/actions/user'

const Register = () => {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [imagePrev, setImagePrev] = useState("")
  const [image, setImage] = useState('')

  const dispatch = useDispatch();

  const changeImageHandler = (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()

    reader.readAsDataURL(file)

    reader.onloadend = () => {
      setImagePrev(reader.result)
    }
    setImage(file)
  }

  const submitHandler = (e) => {
    e.preventDefault();
    if (!image) {
      alert('Please select an avatar image');
      return;
    }
    const myForm = new FormData();

    myForm.append('name',name)
    myForm.append('email',email)
    myForm.append('password',password)
    myForm.append('file',image)

    dispatch(register(myForm));
  }

  return (
    <div className='flex items-center justify-center w-full min-h-screen mt-24 mb-20'>
      <div className='flex flex-col justify-center h-full space-y-8'>
        <h1 className='text-2xl font-bold uppercase'>Register to CourseBundler</h1>

        <form onSubmit={submitHandler} className='w-full'>
          {/* Avatar */}
          <div className='flex justify-center my-4'>
            <img
              src={imagePrev || defaultimage} // Default avatar if no image is uploaded
              className='object-cover w-24 h-24 border-2 border-gray-300 rounded-full'
              alt='profile-img'
            />
          </div>

          {/* Name */}
          <div className='my-4'>
            <label 
              htmlFor="name" 
              className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              required
              id='name'
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder='abc'
              type='text'
              className='block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500'
            />
          </div>

          {/* Email */}
          <div className='my-4'>
            <label 
              htmlFor="email" 
              className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              required
              id='email'
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder='abc@gmail.com'
              type='email'
              className='block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500'
            />
          </div>

          {/* Password */}
          <div className='my-4'>
            <label 
              htmlFor="password" 
              className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              required
              id='password'
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder='Enter Your Password'
              type='password'
              className='block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500'
            />
          </div>

          {/* Choose Avatar */}
          <div className='my-4'>
            <label 
              htmlFor="chooseAvatar" 
              className="block text-sm font-medium text-gray-700">
              Choose Avatar
            </label>
            <input
              required
              accept='image/*'
              id='chooseAvatar'
              type='file'
              className='block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500'
              onChange={changeImageHandler}
            />
          </div>

          {/* Submit Button */}
          <button className='w-full p-2 my-4 bg-yellow-400 rounded' type='submit'>Sign Up</button>

          {/* Login Link */}
          <div className='my-2'>
            Already Signed Up? <Link to='/login'>
              <button className='text-yellow-400' type='button'>Login</button>
            </Link> here
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register
