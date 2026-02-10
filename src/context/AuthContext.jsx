import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

const AuthContext = createContext(null)

const AuthProvider = ({children}) => {

    const [user, setUser] = useState()

    function signup(email, password) {
        
    }

    function login(params) {
        
    }

  return (
    <AuthContext.Provider>{children}</AuthContext.Provider>
  )
}

export default AuthProvider
