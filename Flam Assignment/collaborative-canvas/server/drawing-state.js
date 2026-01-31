class DrawingState {
  constructor() {
    this.operations = [];
    this.redoStack = [];
  }

  add(op) {
    this.operations.push(op);
    this.redoStack = [];
  }

  undo() {
    if (this.operations.length > 0) {
      this.redoStack.push(this.operations.pop());
    }
  }

  redo() {
    if (this.redoStack.length > 0) {
      this.operations.push(this.redoStack.pop());
    }
  }
}

module.exports = DrawingState;
