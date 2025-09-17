import { Button } from '@/components/buttons/Button';
import type { ITaskItem } from '@/types/Tasks';

export const TaskItem = ({
  task,
  getColumnName,
  onEdit,
  onDelete,
}: ITaskItem) => (
  <li className="flex items-center border rounded-md shadow-lg p-4">
    <p className="font-medium text-lg flex-grow">{task.title}</p>
    <p className="text-gray-600 w-64">{getColumnName(task.columnId)}</p>

    <Button
      className="text-blue-500 hover:text-blue-700 cursor-pointer"
      type="button"
      label="Edit"
      onClick={() => onEdit(task.id)}
    />
    <Button
      className="text-red-500 hover:text-red-700 cursor-pointer ml-10"
      type="button"
      label="Delete"
      onClick={() => onDelete(task.id)}
    />
  </li>
);
