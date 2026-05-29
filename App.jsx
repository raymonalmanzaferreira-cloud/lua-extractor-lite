import React, { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider } from 'react-query'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import MainLayout from './layouts/MainLayout'
import UploadPage from './pages/UploadPage'
import ResultsPage from './pages/ResultsPage'
import HistoryPage from './pages/HistoryPage'
import './App.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    }
  }
})

function App() {
  const [currentPage, setCurrentPage] = useState('upload')
  const [conversionId, setConversionId] = useState(null)
  const [conversion, setConversion] = useState(null)

  const handleUploadComplete = (data) => {
    setConversion(data)
    setConversionId(data.conversionId)
    setCurrentPage('results')
  }

  const handleNavigation = (page) => {
    setCurrentPage(page)
    if (page !== 'results') {
      setConversion(null)
      setConversionId(null)
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <MainLayout currentPage={currentPage} onNavigate={handleNavigation}>
        {currentPage === 'upload' && <UploadPage onComplete={handleUploadComplete} />}
        {currentPage === 'results' && conversion && <ResultsPage conversion={conversion} />}
        {currentPage === 'history' && <HistoryPage />}
      </MainLayout>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </QueryClientProvider>
  )
}

export default App
