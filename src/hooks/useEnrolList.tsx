import { useState, useEffect } from "react";
import type { Student } from "../entities/Student";
import { v4 as uuidv4 } from "uuid";
import { type IColumn } from "@fluentui/react";
import { MdEdit, MdDelete } from "react-icons/md";

const useEnrolList = (
  student: Student | undefined,
  onStudentRemoved: (student: Student) => void,
  onStudentEditing: (student: Student) => void,
) => {

  const [items, setItems] = useState<Student[]>([]);

  const handleDelete = (item: Student) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    onStudentRemoved(item);
  };

  const handleEdit = (item: Student) => {
    onStudentEditing(item);
  };

  const columns: IColumn[] = [{
    key: 'fname', name: 'Nombre', fieldName: 'firstName', minWidth: 90, maxWidth: 200, isResizable: true
},{
    key:'lname', name: 'Apellido', fieldName: 'lastName', minWidth: 90, maxWidth: 200, isResizable: true
},{
    key:'program', name: 'Estudios', fieldName: 'program', minWidth: 60, maxWidth: 200, isResizable: true
},{
    key:'actions', name: 'Acciones', fieldName: 'actions', minWidth: 110, maxWidth: 150, isResizable: false, onRender: (item: any) => (
        <div className="flex items-center gap-3">
            <button type="button" onClick={() => handleEdit(item)} className="text-slate-600 hover:text-indigo-600" aria-label="Editar">
                <MdEdit className="text-lg"/>
            </button>
            <button type="button" onClick={() => handleDelete(item)} className="text-slate-600 hover:text-red-600" aria-label="Eliminar">
                <MdDelete className="text-lg"/>
            </button>
        </div>
    ),
}];

useEffect(() => {
    if(student){
        const currentID = student.id;
        if(currentID == undefined){
            const studentWithID: Student = {
                ...student,
                id: uuidv4()
            };
            setItems(prev => [...prev, studentWithID]);
        }else{
            setItems(prev => {
                const studentIndex = prev.findIndex(item => item.id === student!.id);
                if(studentIndex !== -1){
                    const updatedItems = [...prev];
                    updatedItems[studentIndex] = {...student! }; //reemplazamos el estudiante
                    return updatedItems;
            }else{
                //TODO ya lo gestionaremos mejor
                console.log('No encontramos el estudiante con ID: ' + studentIndex);
                return prev;
            }
            })
        }
    }
}, [student]);

return {
    items,
    columns
}

};

export default useEnrolList;