import React, { Component } from 'react'
import { useFetch } from './useFetch'
import App from '../App'

export class Header extends Component {
  render() {
    return (
        
      <div className='border-b-2 border-b-blue-50  m-4 w-full text-center text-3xl' > Products                 <pre >                   </pre>   <div className="relative inline-block group">

  <button
    onClick={ this.props.refetch }
    className="px-4 py-2 bg-blue-500 text-white rounded"
  >
    Re-fetch
  </button>

 
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs px-2 py-1
                   rounded whitespace-nowrap z-10">
    Toggle  Network  Offline in    DevTools  to test  fetch  error   handling
  </span>
</div>
  </div>
      
    )
  }
}

export default Header