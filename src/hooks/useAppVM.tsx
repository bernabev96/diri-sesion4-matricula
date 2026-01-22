import { useState, type ChangeEvent } from "react";
import type { Student } from "../entities/Student";

const useAppVM = () => {
  const [program, setProgram] = useState("UG");
  const [upEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  const [student, setStudent] = useState<Student>();
  const [editingStudent, setEditingStudent] = useState<Student>();

  const handleChangeProgram = (event: ChangeEvent<HTMLLIElement>) => {
    setProgram(event.target.value.toString());
  };

  const selectedEnrolments = (): number => {
    return program == "UG" ? upEnrolments : pgEnrolments;
  };

  const handleStudentChanged = (student: Student) => {
    if (!student.id) {
      if (student.program === "UG") {
        setUGEnrolments((prev) => prev + 1);
      } else {
        setPGEnrolments((prev) => prev + 1);
      }
      setStudent(student);
      return;
    }

    const prevProgram = editingStudent?.program;
    const newProgram = student.program;
    if (prevProgram && prevProgram !== newProgram) {
      if (prevProgram === "UG") {
        setUGEnrolments((prev) => Math.max(0, prev - 1));
      } else {
        setPGEnrolments((prev) => Math.max(0, prev - 1));
      }
      if (newProgram === "UG") {
        setUGEnrolments((prev) => prev + 1);
      } else {
        setPGEnrolments((prev) => prev + 1);
      }
    }
    setStudent(student);
    setEditingStudent(undefined);
  };

  const handleStudentRemoved = (student: Student): void => {
    if (student.program === "UG") {
      setUGEnrolments((prev) => Math.max(0, prev - 1));
    } else {
      setPGEnrolments((prev) => Math.max(0, prev - 1));
    }
    //student.program === 'UG' ? setUGEnrolments(upEnrolments - 1) : setPGEnrolments(pgEnrolments - 1);
  };

  return {
    program,
    upEnrolments,
    pgEnrolments,
    student,
    editingStudent,
    setEditingStudent,
    handleChangeProgram,
    selectedEnrolments,
    handleStudentChanged,
    handleStudentRemoved
  };
};

export default useAppVM;