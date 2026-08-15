import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import FileUploadPage from "./pages/FileUploadPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Default Route */}

        <Route
          path="/"
          element={
            <Navigate
              to="/file-upload"
              replace
            />
          }
        />

        {/* File Upload */}

        <Route
          path="/file-upload"
          element={<FileUploadPage />}
        />

        {/* 404 */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;