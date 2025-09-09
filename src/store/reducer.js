import { ADD_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from './actions';

const initialState = {
  tasks: [],
  filter: 'all' // 'all' | 'done' | 'not_done'
};

let nextId = 1;

export default function reducer(state = initialState, action) {
  switch(action.type) {
    case ADD_TASK:
      const newTask = {
        id: nextId++,
        description: action.payload.description,
        isDone: false,
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask]
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? { ...task, isDone: !task.isDone } : task
        )
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? { ...task, description: action.payload.description } : task
        )
      };

    case SET_FILTER:
      return {
        ...state,
        filter: action.payload.filter
      };

    default:
      return state;
  }
}
