import { useState } from "react";
import "./App.css";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Paper,
  IconButton,
} from "@mui/material";
import axios from "axios";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const toggleTheme = () => {
    setDarkMode((prev) => {
      localStorage.setItem("theme", !prev ? "dark" : "light");
      return !prev;
    });
  };

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post("https://email-assistant-backend-g0py.onrender.com/api/email/generate", {
        emailContent,
        tone,
      });

      setGeneratedReply(
        typeof response.data === "string" ? response.data : JSON.stringify(response.data)
      );
    } catch (error) {
      setError("Failed to generate email reply. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Motion.div
        animate={{
          backgroundColor: darkMode ? "#0d1117" : "#e7e6ff",
        }}
        transition={{ duration: 0.7 }}
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px",
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 4,
              backdropFilter: "blur(14px)",
              background: darkMode ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.35)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                ✨ Email Reply Generator
              </Typography>

              <Motion.div whileTap={{ rotate: 360, scale: 0.9 }} transition={{ duration: 0.4 }}>
                <IconButton
                  onClick={toggleTheme}
                  sx={{ color: darkMode ? "yellow" : "black", fontSize: "24px" }}
                >
                  {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
              </Motion.div>
            </Box>

            <Box sx={{ mx: 1 }}>
              {/* Input */}
              <Motion.div initial={{ opacity: 0.5, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  variant="outlined"
                  label="Original Email Content"
                  value={emailContent || ""}
                  onChange={(e) => setEmailContent(e.target.value)}
                  sx={{
                    mb: 2,
                    background: darkMode ? "rgba(255,255,255,0.1)" : "white",
                    borderRadius: 2,
                    "& .MuiInputLabel-root": { color: darkMode ? "white" : "black" },
                    "& .MuiInputBase-input": { color: darkMode ? "white" : "black" },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: darkMode ? "white" : undefined,
                    },
                    "& .MuiOutlinedInput-root.Mui-focused": {
                      boxShadow: "0 0 8px rgba(0,0,0,0.25)",
                      transform: "scale(1.01)",
                    },
                  }}
                />
              </Motion.div>

              {/* Tone Dropdown */}
              <Motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel sx={{ color: darkMode ? "white" : "black" }}>
                    Tone (Optional)
                  </InputLabel>
                  <Select
                    value={tone}
                    label="Tone (Optional)"
                    onChange={(e) => setTone(e.target.value)}
                    sx={{
                      background: darkMode ? "rgba(255,255,255,0.1)" : "white",
                      borderRadius: 2,
                      "& .MuiSelect-select": { color: darkMode ? "white" : "black" },
                      "& svg": { color: darkMode ? "white" : "black" },
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: darkMode ? "white" : undefined,
                      },
                    }}
                  >
                    <MenuItem value="">None</MenuItem>
                    <MenuItem value="professional">Professional</MenuItem>
                    <MenuItem value="casual">Casual</MenuItem>
                    <MenuItem value="friendly">Friendly</MenuItem>
                  </Select>
                </FormControl>
              </Motion.div>

              {/* Button */}
              <Motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={!emailContent || loading}
                  fullWidth
                  sx={{
                    py: 1.8,
                    borderRadius: 3,
                    fontSize: "1.1rem",
                    background: "linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)",
                  }}
                >
                  {loading ? <CircularProgress size={26} sx={{ color: "white" }} /> : "🚀 Generate Reply"}
                </Button>
              </Motion.div>
            </Box>

            {/* Error */}
            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}

            {/* AI Response */}
            <AnimatePresence>
              {generatedReply && (
                <Motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
                  <Box
                    sx={{
                      mt: 4,
                      p: 2,
                      background: "rgba(255,255,255,0.85)",
                      borderRadius: 3,
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }} gutterBottom>
                      Generated Reply:
                    </Typography>

                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      variant="outlined"
                      value={generatedReply || ""}
                      inputProps={{ readOnly: true }}
                      sx={{
                        background: "white",
                        borderRadius: 2,
                      }}
                    />

                    <Motion.div whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outlined"
                        sx={{ mt: 2, borderRadius: 3 }}
                        onClick={() => navigator.clipboard.writeText(generatedReply)}
                      >
                        📋 Copy to Clipboard
                      </Button>
                    </Motion.div>
                  </Box>
                </Motion.div>
              )}
            </AnimatePresence>
          </Paper>
        </Container>
      </Motion.div>
    </ThemeProvider>
  );
}

export default App;
