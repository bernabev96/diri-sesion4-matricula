import { useRef, useState, useEffect, type FormEvent } from "react";
import type { Student } from "../entities/Student";

const useEnrolmentForm = (
  chosenProgram: string,
  onStudentChanged: (student: Student) => void,
  editingStudent?: Student,
) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [btnTitle, setBtnTitle] = useState("Registrar");
  const [editingStudentID, setEditingStudentID] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLInputElement;
    if (!submitter || submitter.value != "Cancelar") {
      setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
      //if(!editingStudentID){
      //    props.onChangeEnrolments(props.currentEnrolments + 1);
      //}
      const student: Student = {
        id: editingStudentID,
        firstName: firstName,
        lastName: lastName,
        program: chosenProgram,
      };
      onStudentChanged(student);
    }

    //event.currentTarget.reset(); // para limpiar el formulario
    setEditingStudentID(undefined);
    setFirstName("");
    setLastName("");
    nameInputRef.current?.focus();
    event.preventDefault(); //para evitar la recarga
    setBtnTitle("Registrar");
  };

  useEffect(() => {
    if (editingStudent) {
      setEditingStudentID(editingStudent.id);
      setFirstName(editingStudent.firstName);
      setLastName(editingStudent.lastName);
      setBtnTitle("Actualizar");
      nameInputRef.current?.focus();
    }
  }, [editingStudent]);

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    handleSubmit,
    btnTitle,
    editingStudentID,
    welcomeMessage,
    nameInputRef
  }
};

export default useEnrolmentForm;