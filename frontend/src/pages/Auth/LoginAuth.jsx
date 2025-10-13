if (user.role === "admin") navigate("/admin/dashboard");
else if (user.role === "teacher") navigate("/teacher/dashboard");
else if (user.role === "student") navigate("/student/dashboard");
else if (user.role === "parent") navigate("/parent/dashboard");
else if (user.role === "hr") navigate("/hr/dashboard");
else navigate("/not-authorized");
