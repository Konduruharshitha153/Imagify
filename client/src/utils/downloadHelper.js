/**
 * Download helper utility
 * Downloads image directly or proxies through the backend download endpoint to bypass CORS.
 */
export async function downloadImage(imageUrl, filename = 'imagify-art.png') {
  try {
    if (imageUrl.startsWith('data:')) {
      // Direct Data URI download
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return true;
    }

    // For external URLs, use backend download proxy to guarantee no CORS block
    const proxyUrl = `/api/images/download?url=${encodeURIComponent(imageUrl)}&filename=${encodeURIComponent(filename)}`;
    const link = document.createElement('a');
    link.href = proxyUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (error) {
    console.error('Download failed:', error);
    // Fallback: open in new tab
    window.open(imageUrl, '_blank');
    return false;
  }
}
