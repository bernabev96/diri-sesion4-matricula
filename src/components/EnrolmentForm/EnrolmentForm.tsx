import "./EnrolmentForm.css";
import type { Student } from "../../entities/Student";
import useEnrolmentForm from '../../hooks/useEnrolmentForm';

interface EnrolmentFormProps {
    chosenProgram: string;
    onStudentChanged: (student: Student) => void;
    editingStudent?: Student;
}

const EnrolmentForm = ({chosenProgram, onStudentChanged, editingStudent}: EnrolmentFormProps) => {

    const {
        firstName,
        setFirstName,
        lastName,
        setLastName,
        handleSubmit,
        btnTitle,
        editingStudentID,
        welcomeMessage,
        nameInputRef
    } = useEnrolmentForm(chosenProgram, onStudentChanged, editingStudent);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Datos del estudiante - <span className="text-indigo-600">{chosenProgram}</span></h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-medium text-slate-600 mb-1">Nombre:</label>
                <input type="text" name="fname" onChange={(event) => setFirstName(event.target.value)} ref={nameInputRef} value={firstName} className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                <label className="block text-sm font-medium text-slate-600 mb-1">Apellido:</label>
                <input type="text" name="lname" onChange={(event) => setLastName(event.target.value)} value={lastName} className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <div className="flex gap-3 pt-2">
                    <input type="submit" value={btnTitle} className="flex-1 rounded-md bg-indigo-600 text-white py-2 font-medium hover:bg-indigo-700 transition"/>
                    {editingStudentID && (<input type="submit" value="Cancelar" className="flex-1 rounded-md bg-slate-200 text-slate-700 py-2 font-medium hover:bg-slate-300 transition"/>)}
                </div>
            </form>
            {welcomeMessage && <p className="mt-4 text-sm text-green-600 font-medium">{welcomeMessage}</p>}
        </div>
    );
};

export default EnrolmentForm;