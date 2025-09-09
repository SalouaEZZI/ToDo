import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../store/actions';

export default function TaskList() {
  const tasks = useSelector(state => state.tasks);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if(filter === 'done') return task.isDone;
    if(filter === 'not_done') return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter('all'))}>Tous</button>
        <button onClick={() => dispatch(setFilter('done'))}>Effectués</button>
        <button onClick={() => dispatch(setFilter('not_done'))}>Non effectués</button>
      </div>

      {filteredTasks.length === 0 ? (
        <p>Aucune tâche à afficher.</p>
      ) : (
        filteredTasks.map(task => <Task key={task.id} task={task} />)
      )}
    </div>
  );
}
