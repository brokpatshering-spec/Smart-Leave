import React from "react";
import { LeaveForm } from "./LeaveForm.jsx";
export function ReviseLeave(props) { return <LeaveForm {...props} emergency={props.request?.type==='Emergency'}/>; }
