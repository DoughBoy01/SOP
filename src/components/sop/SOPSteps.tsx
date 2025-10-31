import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Grip, Plus, Clock, Paperclip, Trash2 } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  attachments: File[];
  checklist: { id: string; text: string; checked: boolean; }[];
}

export const SOPSteps = () => {
  const [steps, setSteps] = React.useState<Step[]>([]);

  const addStep = () => {
    const newStep: Step = {
      id: Date.now().toString(),
      title: '',
      description: '',
      estimatedTime: '',
      attachments: [],
      checklist: [],
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (stepId: string) => {
    setSteps(steps.filter(step => step.id !== stepId));
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(steps);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setSteps(items);
  };

  const addChecklistItem = (stepId: string) => {
    setSteps(steps.map(step => {
      if (step.id === stepId) {
        return {
          ...step,
          checklist: [
            ...step.checklist,
            { id: Date.now().toString(), text: '', checked: false }
          ]
        };
      }
      return step;
    }));
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg border border-base-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-serif font-semibold">Procedure Steps</h2>
        <button onClick={addStep} className="btn btn-primary btn-sm gap-2">
          <Plus className="h-4 w-4" />
          Add Step
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="steps">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-4"
            >
              {steps.map((step, index) => (
                <Draggable key={step.id} draggableId={step.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className="bg-base-100 p-4 rounded-lg border border-base-300"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          {...provided.dragHandleProps}
                          className="cursor-move pt-2"
                        >
                          <Grip className="h-5 w-5 text-base-content/50" />
                        </div>

                        <div className="flex-grow space-y-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="form-control flex-grow">
                              <input
                                type="text"
                                placeholder={`Step ${index + 1} Title`}
                                className="input input-bordered w-full"
                                value={step.title}
                                onChange={(e) => {
                                  const newSteps = [...steps];
                                  newSteps[index].title = e.target.value;
                                  setSteps(newSteps);
                                }}
                              />
                            </div>
                            <div className="form-control w-32">
                              <div className="input-group">
                                <input
                                  type="number"
                                  placeholder="Time"
                                  className="input input-bordered w-full"
                                  value={step.estimatedTime}
                                  onChange={(e) => {
                                    const newSteps = [...steps];
                                    newSteps[index].estimatedTime = e.target.value;
                                    setSteps(newSteps);
                                  }}
                                />
                                <span className="btn btn-square">
                                  <Clock className="h-4 w-4" />
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeStep(step.id)}
                              className="btn btn-ghost btn-square"
                            >
                              <Trash2 className="h-4 w-4 text-error" />
                            </button>
                          </div>

                          <div className="form-control">
                            <textarea
                              placeholder="Step description..."
                              className="textarea textarea-bordered h-24"
                              value={step.description}
                              onChange={(e) => {
                                const newSteps = [...steps];
                                newSteps[index].description = e.target.value;
                                setSteps(newSteps);
                              }}
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <button className="btn btn-sm gap-2">
                              <Paperclip className="h-4 w-4" />
                              Attach Files
                            </button>
                            <button
                              onClick={() => addChecklistItem(step.id)}
                              className="btn btn-sm gap-2"
                            >
                              <Plus className="h-4 w-4" />
                              Add Checklist Item
                            </button>
                          </div>

                          {step.checklist.length > 0 && (
                            <div className="space-y-2">
                              {step.checklist.map((item) => (
                                <div key={item.id} className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={item.checked}
                                    className="checkbox"
                                    onChange={(e) => {
                                      const newSteps = [...steps];
                                      const checklistItem = newSteps[index].checklist.find(
                                        (i) => i.id === item.id
                                      );
                                      if (checklistItem) {
                                        checklistItem.checked = e.target.checked;
                                      }
                                      setSteps(newSteps);
                                    }}
                                  />
                                  <input
                                    type="text"
                                    placeholder="Checklist item..."
                                    className="input input-bordered input-sm flex-grow"
                                    value={item.text}
                                    onChange={(e) => {
                                      const newSteps = [...steps];
                                      const checklistItem = newSteps[index].checklist.find(
                                        (i) => i.id === item.id
                                      );
                                      if (checklistItem) {
                                        checklistItem.text = e.target.value;
                                      }
                                      setSteps(newSteps);
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};