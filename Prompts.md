
This project is a simple task management board like Trello using React.js, Vite, Tailwind CSS, and dnd-kit.

Features:
- Add task
- Delete task
- Move task
- Edit task
- Drag and drop
- Search tasks
- Save tasks using localStorage



I learned:

min-w means minimum width
max-w means maximum width
flex-col stacks items vertically
md:flex-row makes columns side by side on desktop


I asked about useState and prev.

const [tasks, setTasks] = useState([])
tasks stores current data
setTasks updates the data

Adding tasks:

setTasks(prev => [...prev, newTask])
prev means previous state
...prev keeps old tasks


I also used dnd-kit for drag and drop:

DndContext
useSortable
useDroppable

For search filter:

tasks.filter(task =>
  task.text.toLowerCase().includes(search.toLowerCase())
)

For responsive design:

flex-col md:flex-row

Finally I pushed the project to GitHub, deployed it on Vercel
, and recorded a demo video explaining the features.