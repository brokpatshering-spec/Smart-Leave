import React from "react";
import { LeaveForm } from "./LeaveForm.jsx";
export function EmergencyLeave(props) { return <LeaveForm {...props} emergency={true}/>; }
