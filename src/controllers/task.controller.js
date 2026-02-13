import Task from "../models/Task.js"; // Make sure the filename matches exactly

export const createTask = async (req, res, next) => {
  try {
     
    console.log("SESSION:", req.session);
    if (!req.session.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { title } = req.body;

    const task = await Task.create({
      title,
      userId: req.session.userId
    });
   res.redirect("/dashboard");

  } catch (err) {
    next(err);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const { status } = req.query; // optional filter: pending, completed
    const filter = { user: req.session.userId };
    if (status) filter.status = status;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "completed", "deleted"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.session.userId },
      { status },
      { new: true }
    );

    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });

    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.session.userId });

    if (!task)
      return res.status(404).json({ success: false, message: "Task not found" });

    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};


