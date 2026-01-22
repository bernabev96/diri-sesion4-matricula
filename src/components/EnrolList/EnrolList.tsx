import './EnrolList.css';
import { DetailsList, SelectionMode } from '@fluentui/react/lib/DetailsList';
import { initializeIcons } from '@fluentui/react/lib/Icons';
import type { Student } from '../../entities/Student';
import useEnrolList from '../../hooks/useEnrolList';

initializeIcons(); //requerido por FluentUI

interface EnrolListProps {
    student?: Student;
    onStudentRemoved: (student: Student) => void;
    onStudentEditing: (student: Student) => void;
}

const EnrolList = ({ student, onStudentRemoved, onStudentEditing }: EnrolListProps) => {

    const {items, columns } = useEnrolList(student, onStudentRemoved, onStudentEditing);

    return (
        <div className='enrolList w-full min-w-0 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-2.5 overflow-hidden'>
            <div className='flex items-center justify-between'>
                <h3 className='text-lg font-semibold text-slate-800'>Listado</h3>
            </div>
            <div className='overflow-x-auto -mx-4 px-4 min-w-0'>
                <DetailsList items={items} columns={columns} selectionMode={SelectionMode.none} />
            </div>
        </div>
    );
}

export default EnrolList;