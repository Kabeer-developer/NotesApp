const Note = require('../models/noteModel');

// create
const createNote = async (req,res) => {
    try {
        const {title,content,createdAt} = req.body;
        const note = new Note({title,content,createdAt});

        await note.save();
        res.status(201).json(note);
    }
    catch (e) {
        res.status(500).json ({message: e.message});
    }
}

const getNotes = async (req,res) => {
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    }
    catch (e) {
        res.status(500).json({message: e.message});
    }
}

const updateNote = async (req,res) => {
    try {
        const {id} = req.params;
        const updateNote = await Note.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json(updateNote);
    }
    catch (e){
        res.status(500).json({message: e.message});
    }
}

const deleteNote = async (req,res) => {
    try {
        const {id} = req.params;
        await Note.findByIdAndDelete(id);
        res.status(200).json({message: "Note deleted successfully"});
    }
    catch (e) {
        res.status(500).json({message: e.message});
    }
}

module.exports = {createNote,getNotes,updateNote,deleteNote};

