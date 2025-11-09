import React from 'react'
import { NavLink } from 'react-router-dom'
import CIcon from '@coreui/icons-react'

import { cilMagnifyingGlass, cilPencil, cilTrash } from '@coreui/icons'
const ProfileManagement = () => {

  return (
    <>
      <section className="tableSection">
        <div className="card">
          <div className="card-body">
            <div className="searchFeald">
              <div className="searchBox">
                <input type="text" placeholder="Search here" />
                <button className="btn btn-outline-warning active" aria-current="page" type="button">
                  Search
                </button>
              </div>
              <div className="searchBtn">
                <button className="btn btn-outline-secondary" type="button">
                  Export
                </button>
                <button className="btn btn-outline-warning active" aria-current="page" type="button">
                  Add User
                </button>
              </div>
            </div>
            <div className="container-fliud">
              <h2>All User list</h2>
              <div className="mainContent">
                <table>
                  <thead>
                    <tr>
                      <th>SL</th>
                      <th>User Name</th>
                      <th>User Mobile</th>
                      <th>User Email</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
             
                  <tr>
                    <td>01</td>
                    <td>Nsme</td>
                    <td>Mobile Number</td>
                    <td>Emain ID</td>
                    <td>
                      <div className="actionTable">
                        <NavLink>
                          <CIcon icon={cilMagnifyingGlass} custom ClassName="nav-icon" />

                        </NavLink>
                        <NavLink>
                        <CIcon icon={cilPencil} custom ClassName="nav-icon" />
                        </NavLink>
                      </div>
                    </td>
                  </tr>
            
              </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProfileManagement
