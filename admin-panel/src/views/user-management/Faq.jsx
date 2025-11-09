import React from 'react'
import { NavLink } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass, cilPencil, cilTrash } from '@coreui/icons'

const Faq = () => {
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
                <NavLink to="/AddFaq">
                  <button className="btn btn-outline-warning active" aria-current="page" type="button">
                    Add FAQ
                  </button>
                </NavLink>
              </div>
            </div>
            <div className="container-fliud">
              <h2>Frequently Asked Questions</h2>
              <div className="mainContent">
                <table>
                  <thead>
                    <tr>
                      <th>SL</th>
                      <th>Question</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>01</td>
                      <td>What is Shortcut?</td>
                      <td>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate hic
                        temporibus nisi eligendi nesciunt facilis natus minus animi ullam doloribus.
                      </td>

                      <td>
                        <div className="actionTable">
                          <NavLink to="/add-faq">
                            <CIcon icon={cilPencil} custom className="nav-icon" />
                          </NavLink>
                          <NavLink>
                            <CIcon icon={cilTrash} custom className="nav-icon" />
                          </NavLink>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>02</td>
                      <td>How does Shortcut works?</td>
                      <td>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae et enim
                        dolorum libero at commodi excepturi dignissimos delectus reiciendis.
                        Veritatis.
                      </td>

                      <td>
                        <div className="actionTable">
                          <NavLink to="/add-faq">
                            <CIcon icon={cilPencil} custom className="nav-icon" />
                          </NavLink>
                          <NavLink>
                            <CIcon icon={cilTrash} custom className="nav-icon" />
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

export default Faq
