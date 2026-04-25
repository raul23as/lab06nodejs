import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts", { posts });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getCreate(req, res) {
        try {
            const users = await userRepository.findAll();
            res.render("postCreate", { users, error: null });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async create(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            const hashtagsArray = hashtags ? hashtags.split(",").map(h => h.trim()) : [];
            await postService.createPost(userId, { title, content, hashtags: hashtagsArray, imageUrl });
            res.redirect("/posts");
        } catch (error) {
            const users = await userRepository.findAll();
            res.render("postCreate", { users, error: error.message });
        }
    }
    async getEdit(req, res) {
        try {
            const post = await postService.getPostById(req.params.id);
            const users = await userRepository.findAll();
            res.render("postEdit", { post, users, error: null });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async update(req, res) {
        try {
            const { title, content, hashtags, imageUrl } = req.body;
            const hashtagsArray = hashtags ? hashtags.split(",").map(h => h.trim()) : [];
            await postService.updatePost(req.params.id, { title, content, hashtags: hashtagsArray, imageUrl });
            res.redirect("/posts");
        } catch (error) {
            const post = await postService.getPostById(req.params.id);
            const users = await userRepository.findAll();
            res.render("postEdit", { post, users, error: error.message });
        }
    }
    async delete(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new PostController();