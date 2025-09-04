import React from "react";
import { Card, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { motion } from "framer-motion";

const BlogCard = ({ blog }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.03 }}
      className="h-100"
    >
      <Card className="h-100 shadow-sm border-0">
        <Card.Body>
          <Card.Title>
            <Link
              to={`/blog/${blog._id}`}
              className="text-decoration-none text-dark"
            >
              {blog.title}
            </Link>
          </Card.Title>

          <Card.Subtitle className="mb-2 text-muted">
            {blog.author.name} • {format(new Date(blog.createdAt), "PPP")}
          </Card.Subtitle>

          <Card.Text>
            {blog.content.replace(/<[^>]+>/g, "").slice(0, 120)}...
          </Card.Text>

          <div className="mt-2">
            {blog.tags.map(tag => (
              <Badge bg="secondary" className="me-1" key={tag}>
                {tag}
              </Badge>
            ))}
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default BlogCard;