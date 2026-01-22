import './App.css'
import EnrolmentForms from './components/EnrolmentForm/EnrolmentForm'
import EnrolList from './components/EnrolList/EnrolList'
import useAppVM from './hooks/useAppVM'

function App() {
  
  const {
    program,
    student,
    editingStudent,
    setEditingStudent,
    handleChangeProgram,
    selectedEnrolments,
    handleStudentChanged,
    handleStudentRemoved
  } = useAppVM();
  

  return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 flex items-center justify-center">
        <div className='w-full max-w-[1200px] bg-white border border-slate-200 rounded-2xl p-6 shadow-sm'>
          <div className='flex flex-col gap-3'>
            <div className='text-base font-semibold text-slate-800'>Selecciona el tipo de estudio: </div>
            <ul className='flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 p-0 m-0 list-none'>
              <li className='inline-flex flex-wrap items-center gap-4 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200' onChange={handleChangeProgram}>
              <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                <input type='radio' value='UG' name='programGroup' defaultChecked />
                Grado
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                <input type='radio' className='radioSel' value='PG' name='programGroup' />
                Postgrado
                </label>
              </li>
              <li className='font-semibold text-slate-700'>Matriculas actuales: {selectedEnrolments()}</li>
            </ul>
          </div>
          <div className='mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[420px_minmax(0,1fr)] items-start'>
            <EnrolmentForms chosenProgram={program} onStudentChanged={handleStudentChanged} editingStudent={editingStudent} />
            <EnrolList student={student} onStudentRemoved={handleStudentRemoved} onStudentEditing={setEditingStudent} />
          </div>
      </div>
      </div>
  )
}

export default App
