const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todolist', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected for migration'))
.catch(err => console.log('MongoDB connection error:', err));

// Define schemas (same as in server.js)
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 }
}, { timestamps: true });

const todoSchema = new mongoose.Schema({
    text: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Todo = mongoose.model('Todo', todoSchema);

async function migrateTodos() {
    try {
        console.log('Starting migration...');
        
        // Find todos without user field
        const todosWithoutUser = await Todo.find({ user: { $exists: false } });
        console.log(`Found ${todosWithoutUser.length} todos without user field`);
        
        if (todosWithoutUser.length === 0) {
            console.log('No migration needed. All todos have user field.');
            return;
        }
        
        // Find or create a default user
        let defaultUser = await User.findOne({ email: 'default@example.com' });
        
        if (!defaultUser) {
            // Create a default user
            const bcrypt = require('bcryptjs');
            const hashedPassword = await bcrypt.hash('password123', 12);
            
            defaultUser = new User({
                username: 'defaultuser',
                email: 'default@example.com',
                password: hashedPassword
            });
            
            await defaultUser.save();
            console.log('Created default user: default@example.com / password123');
        }
        
        // Update all todos without user to belong to default user
        const result = await Todo.updateMany(
            { user: { $exists: false } },
            { user: defaultUser._id }
        );
        
        console.log(`Migrated ${result.modifiedCount} todos to default user`);
        console.log('Migration completed successfully!');
        
        // Verify the migration
        const remainingTodos = await Todo.find({ user: { $exists: false } });
        console.log(`Remaining todos without user: ${remainingTodos.length}`);
        
    } catch (error) {
        console.error('Migration error:', error);
    } finally {
        mongoose.connection.close();
    }
}

// Run the migration
migrateTodos();
