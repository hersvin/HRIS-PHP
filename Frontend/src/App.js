import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./layouts/header";
import Sidebar from "./layouts/sidebar";
import Dashboard from "./modules/dashboard";
import Login from "./layouts/login";

import "./App.css";
// import Login from "./modules/login";
import TimekeepingRouting from "./modules/timekeeping/timekeeping-routing";
import Attendance from "./modules/timekeeping/sub-modules/attendance";
import Calendar from "./modules/timekeeping/sub-modules/calendar";
import DailyTimeRecords from "./modules/timekeeping/sub-modules/daily-time-records";
import DTRCorrection from "./modules/timekeeping/sub-modules/DTR-correction";
import LeaveCredits from "./modules/timekeeping/sub-modules/leave-credits";
import LeaveRequest from "./modules/timekeeping/sub-modules/leave-request";
import Schedule from "./modules/timekeeping/sub-modules/schedule";

//TIME KEEPING PAGES
import ScheduleList from "./modules/timekeeping/sub-modules/pages/schedule-list";

import PayrollRouting from "./modules/payroll/payroll-routing";
import EmployeeRouting from "./modules/employee/employee-routing";
import ReportsRouting from "./modules/reports/reports-routing";
import OrganizationRouting from "./modules/organization/organization-routing";
import PiecerateRouting from "./modules/piecerate/piecerate-routing";
import SettingsRouting from "./modules/settings/settings-routing";
import LandingDashboard from "./main";

// ORGANIZATION SUB-MODULES
import Branch from "./modules/organization/sub-modules/branch";
import Department from "./modules/organization/sub-modules/department";
import Position from "./modules/organization/sub-modules/position";
import Classification from "./modules/organization/sub-modules/classification";
import CompanyCode from "./modules/organization/sub-modules/company-code";
import {
  ForgotPassword,
  OTPVerification,
  SetNewPassword,
} from "./modules/forgot-password";
import EmployeeList from "./modules/employee/sub-modules/employee-list";
import EmployeeRequest from "./modules/employee/sub-modules/employee-request";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />
        <Route
          path="main"
          element={<LandingDashboard />}
        />
        <Route
          path="/dashboard"
          element={<LandingDashboard comps={<Dashboard />} />}
        />

        {/* TIMEKEEPING */}
        <Route
          path="/schedule-list"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<ScheduleList />} />}
            />
          }
        />
        <Route
          path="/timekeeping/attendance"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<Attendance />} />}
            />
          }
        />
        <Route
          path="/timekeeping/calendar"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<Calendar />} />}
            />
          }
        />
        <Route
          path="/timekeeping/daily-time-records"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<DailyTimeRecords />} />}
            />
          }
        />
        <Route
          path="/timekeeping/dtr-correction"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<DTRCorrection />} />}
            />
          }
        />
        <Route
          path="/timekeeping/leave-credits"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<LeaveCredits />} />}
            />
          }
        />
        <Route
          path="/timekeeping/leave-request"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<LeaveRequest />} />}
            />
          }
        />
        <Route
          path="/timekeeping/schedule"
          element={
            <LandingDashboard
              comps={<TimekeepingRouting comps={<Schedule />} />}
            />
          }
        />

        <Route
          path="/payroll/loan-management"
          element={<LandingDashboard comps={<PayrollRouting />} />}
        />
        <Route
          path="/employee/employee-list"
          element={
            <LandingDashboard
              comps={<EmployeeRouting comps={<EmployeeList />} />}
            />
          }
        />
        <Route
          path="/employee/employee-request"
          element={
            <LandingDashboard
              comps={<EmployeeRouting comps={<EmployeeRequest />} />}
            />
          }
        />
        <Route
          path="/reports/attendance"
          element={<LandingDashboard comps={<ReportsRouting />} />}
        />

        {/* Organization Routing */}
        <Route
          path="/organization/branch"
          element={
            <LandingDashboard
              comps={<OrganizationRouting comps={<Branch />} />}
            />
          }
        />
        <Route
          path="/organization/department"
          element={
            <LandingDashboard
              comps={<OrganizationRouting comps={<Department />} />}
            />
          }
        />
        <Route
          path="/organization/position"
          element={
            <LandingDashboard
              comps={<OrganizationRouting comps={<Position />} />}
            />
          }
        />
        <Route
          path="/organization/classification"
          element={
            <LandingDashboard
              comps={<OrganizationRouting comps={<Classification />} />}
            />
          }
        />
        <Route
          path="/organization/company-code"
          element={
            <LandingDashboard
              comps={<OrganizationRouting comps={<CompanyCode />} />}
            />
          }
        />

        <Route
          path="/piece-rate/piece-rate"
          element={<LandingDashboard comps={<PiecerateRouting />} />}
        />
        <Route
          path="/settings/general-settings"
          element={<SettingsRouting />}
        />

        <Route element={<Sidebar />} />
        <Route
          path="/forgotPassword"
          element={<ForgotPassword />}
        />
        <Route
          path="/verify"
          element={<OTPVerification />}
        />
        <Route
          path="/passwordReset"
          element={<SetNewPassword />}
        />
      </Routes>
    </Router>
  );
}

export default App;
