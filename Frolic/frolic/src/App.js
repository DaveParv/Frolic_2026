import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';
import Navbar from './Frontend/User/Navbar';
import Dashboard from './Frontend/User/Dashboard';
import Events from './Frontend/User/Events';
import CodeFiesta from './Frontend/User/codeFiesta';
import CreateGroup from './Frontend/User/createGroup';
import DanceBattle from './Frontend/User/danceBattle';
import PosterPresentation from './Frontend/User/posterPresentation';
import RoboRace from './Frontend/User/RoboRace';
import Welcome from './Frontend/User/Welcome';
import Login from './Frontend/User/Login';
import MakePayment from './Frontend/User/MakePayment';
import Register from './Frontend/User/Register';
import Winners from './Frontend/User/Winners';
import AdminNavbar from './Frontend/Admin/AdminNavbar';
import AdminDashboard from './Frontend/Admin/AdminDashboard';
import AddDepartment from './Frontend/Admin/AddDepartment';
import AddEvent from './Frontend/Admin/AddEvent';
import AddInstitute from './Frontend/Admin/AddInstitute';
import AddWinner from './Frontend/Admin/AddWinner';
import EventManagement from './Frontend/Admin/EventManagement';
import UserManagement from './Frontend/Admin/UserManagement';
import Departments from './Frontend/Admin/DepartmentManagement';
import EditDepartment from './Frontend/Admin/EditDepartment';
import EditEvent from './Frontend/Admin/EditEvent';
import EditInstitute from './Frontend/Admin/EditInstitute';
import EditUser from './Frontend/Admin/EditUser';
import EditWinner from './Frontend/Admin/EditWinner';
import InstituteManagement from './Frontend/Admin/InstituteManagement';
import WinnerManagement from './Frontend/Admin/WinnerManagement';
import Layout from './layout';
import AddParticipant from './Frontend/User/AddParticipant';
import AdminLayout from './Adminlayout';

function App() {
  return (
    // <div className="App">
    //   <Navbar />
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <>
       {/* <Navbar /> */}
      <BrowserRouter>
        <Routes>
          {/* Userside Routes */}
          <Route path="/" element={<Welcome/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/*" element={<Layout/>}>
            <Route path="dashboard" element={<Dashboard/>}/>
            <Route path="events" element={<Events/>}>
              <Route path="codefiesta" element={<CodeFiesta/>}/>
              <Route path="dancebattle" element={<DanceBattle/>}/>
              <Route path="posterpresentation" element={<PosterPresentation/>}/>
              <Route path="roborace" element={<RoboRace/>}/>
            </Route>
            <Route path="creategroup" element={<CreateGroup/>}/>
            <Route path="addparticipant" element={<AddParticipant/>}/>
            <Route path="makepayment" element={<MakePayment/>}/>
            <Route path="winners" element={<Winners/>}/>
          </Route>

          {/* Adminside Routes */}
          <Route path="/admin/*" element={<AdminLayout/>}>
            <Route path="admindashboard" element={<AdminDashboard/>}/>
            <Route path="adddepartment" element={<AddDepartment/>}/>
            <Route path="addevent" element={<AddEvent/>}/>
            <Route path="addinstitute" element={<AddInstitute/>}/>
            <Route path="addwinner" element={<AddWinner/>}/>
            <Route path="eventmanagement" element={<EventManagement/>}/>
            <Route path="usermanagement" element={<UserManagement/>}/>
            <Route path="departmentmanagement" element={<Departments/>}/>
            <Route path="editdepartment/:id" element={<EditDepartment/>}/>
            <Route path="editevent/:id" element={<EditEvent/>}/>
            <Route path="editinstitute/:id" element={<EditInstitute/>}/>
            <Route path="edituser/:id" element={<EditUser/>}/>
            <Route path="editwinner/:id" element={<EditWinner/>}/>
            <Route path="institutemanagement" element={<InstituteManagement/>}/>
            <Route path="winnermanagement" element={<WinnerManagement/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
   
  );
}

export default App;
