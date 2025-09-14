import React, { useState } from 'react'
import { ShipWheelIcon } from 'lucide-react'
import { Link } from 'react-router'
import { signup } from '../lib/Api'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'

function SignUp() {
  const [signupData, setSignupData] = useState({
    fullName: "",
    password: "",
    email: "",
  })

  const queryClient = useQueryClient()

  const { mutate: signupMutation, isPending } = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      toast.success("✅ Signup Successful!")
      queryClient.invalidateQueries({ queryKey: ["authUser"] })

      // clear form after success
      setSignupData({
        fullName: "",
        password: "",
        email: ""
      })
    },
    onError: (error) => {
      // handle email already exists
      if (error.response?.data?.message === "Email already exists") {
        toast.error(" Email already exists")
      } else {
        toast.error("❌ Something went wrong. Please try again.")
      }
    }
  })

  const handleSignup = (e) => {
    e.preventDefault()
    signupMutation(signupData)
  }

  return (
    <div className='min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8' data-theme="forest">
      <div className='border border-primary/20 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl overflow-hidden shadow-lg'>

        {/* LEFT SIDE: Logo + Form */}
        <div className='w-full lg:w-1/2 p-4 sm:p-8 flex flex-col justify-center bg-base-100'>
          {/* Logo */}
          <div className='mb-6 flex items-center gap-2'>
            <ShipWheelIcon className="size-10 text-primary" />
            <span className='text-4xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider'>
              Streamify
            </span>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup}>
            <div className='space-y-4'>
              <div>
                <h2 className='text-xl font-semibold'>Create An Account</h2>
                <p className='text-sm opacity-70'>
                  Join Streamify and start your language learning adventure!
                </p>
              </div>

              {/* Full Name */}
              <div className='form-control w-full'>
                <label className='label'>
                  <span className='label-text'>Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder='John-Deo'
                  className='input input-bordered w-full'
                  value={signupData.fullName}
                  required
                  onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                />
              </div>

              {/* Email */}
              <div className='form-control w-full'>
                <label className='label'>
                  <span className='label-text'>Email</span>
                </label>
                <input
                  type="email"
                  placeholder='JohnDeo@gmail.com'
                  className='input input-bordered w-full'
                  value={signupData.email}
                  required
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                />
              </div>

              {/* Password */}
              <div className='form-control w-full'>
                <label className='label'>
                  <span className='label-text'>Password</span>
                </label>
                <input
                  type="password"
                  placeholder='*********'
                  className='input input-bordered w-full'
                  value={signupData.password}
                  required
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                />
              </div>
              <p className='text-xs opacity-70 mb-1'>
                Password must be at least 6 characters long
              </p>

              {/* Terms Checkbox */}
              <div className='form-control'>
                <label className='label cursor-pointer justify-start gap-2'>
                  <input type="checkbox" className='checkbox checkbox-sm' required />
                  <span className='text-sm leading-tight'>
                    I agree to the <span className='text-primary hover:underline'>terms of service</span> and <span className='text-primary hover:underline'>privacy policy</span>
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button className='btn btn-primary w-full' type='submit'>
                {isPending ? "Signing up..." : "Create Account"}
              </button>

              {/* Already have account */}
              <div className='text-center mt-4'>
                <p className='text-sm'>
                  Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE: Illustration/Image */}
        <div className='hidden lg:flex w-full lg:w-1/2 bg-primary/10 item justify-center'>
          <div className='max-w-md  p-8'>
            <div className='relative aspect-square max-w-sm mx-auto'>
              <img src="/public/video-call.png" className='w-full h-full ' alt="Language Connection Illustration " />
            </div>
            <div className='text-center space-y-3  mt-6'>
              <h2 className='font-semibold text-xl'> Connect with language partners worldwide</h2>
              <p className='opacity-70'>Practice conversation, make friends, improve your language skills together</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SignUp
