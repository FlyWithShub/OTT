import React from 'react'
import {
  CAvatar,
  CBadge,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import {
  cilBell,
  cilCreditCard,
  cilCommentSquare,
  cilEnvelopeOpen,
  cilFile,
  cilLockLocked,
  cilSettings,
  cilTask,
  cilUser,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'

// import avatar8 from './../../assets/images/avatars/8.jpg'
// import { useDispatch, useSelector } from 'react-redux'
// import { logout } from '../../features/auth/authSlice'
import { NavLink } from 'react-router-dom'
import profileImg from '../../assets/images/shortcut.png'

const AppHeaderDropdown = () => {
  // const { user, isAuthenticate } = useSelector((state) => state.auth)

  // console.log('user ------------------ ', user.name)

  // var dispatch = useDispatch()
  // const handleLogout = () => {
  //   console.log('handle logout please check...........')

  //   dispatch(logout())
  // }

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0 pe-0" caret={false}>
        {/* <CAvatar src={'../server/'+user.profilePicture} size="md" /> */}
        <img src={profileImg} className="profileImgClass" />
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">SHUB</CDropdownHeader>

        <NavLink to="/profile" className="dropdown-item">
          <CIcon icon={cilUser} className="me-2" />
          Profile
        </NavLink>

        <CDropdownItem>
          <CIcon icon={cilSettings} className="me-2" />
          Settings
        </CDropdownItem>

        <CDropdownDivider />
        <NavLink to="/login" className="dropdown-item">
          <CIcon icon={cilLockLocked} className="me-2" />
          Login
        </NavLink>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
