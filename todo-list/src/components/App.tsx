import { useEffect, useState } from 'react';
import { api } from '../services/api';
import './App.css';
import Trash from '../assets/trash-2.svg';
import Edit from '../assets/pencil.svg';
import Completed from '../assets/bookmark-check.svg';

interface ITask {
  id: string;
  title: string;
  description: string;
  isDone: boolean;
  createdAt: string;
}

export function App() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function loadTasks() {
    const response = await api.get('/tasks');
    setTasks(response.data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreateTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !description) return;

    const response = await api.post('/tasks', { title, description });
    setTasks([response.data, ...tasks]);
    setTitle('');
    setDescription('');
  }

  async function handleToggleDone(id: string, currentStatus: boolean) {
    try {
      await api.patch(`/tasks/${id}`, { isDone: !currentStatus });
      setTasks(
        tasks.map(task =>
          task.id === id ? { ...task, isDone: !currentStatus } : task,
        ),
      );
    } catch (error) {
      console.error('Erro ao concluir tarefa:', error);
    }
  }

  function handleEditTask(task: ITask) {
    setTitle(task.title);
    setDescription(task.description);
    handleDeleteTask(task.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDeleteTask(id: string) {
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <div className='container'>
      <form onSubmit={handleCreateTask}>
        <h1>Lista de tarefas</h1>
        <input
          placeholder='Título'
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder='Descrição'
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <button type='submit'>Criar tarefa</button>
      </form>

      {tasks.map(task => (
        <div key={task.id} className='card'>
          <div className={task.isDone ? 'completed-text' : ''}>
            <p>
              Título: <span>{task.title}</span>
            </p>
            <p>
              Descrição: <span>{task.description}</span>
            </p>
            <p>
              Criada em:{' '}
              <span>
                {new Date(task.createdAt).toLocaleDateString('pt-BR')}
              </span>
            </p>
          </div>

          <div className='button-group'>
            <button onClick={() => handleEditTask(task)}>
              <img src={Edit} alt='Editar' />
            </button>
            <button onClick={() => handleToggleDone(task.id, task.isDone)}>
              <img
                src={Completed}
                alt='Concluir'
                style={{ opacity: task.isDone ? 1 : 0.3 }}
              />
            </button>
            <button onClick={() => handleDeleteTask(task.id)}>
              <img src={Trash} alt='Excluir' />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
