import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, AlertCircle } from "lucide-react";

interface ExcelPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fileUrl: string;
  fileName?: string;
}

/**
 * Excel 文件预览对话框组件
 * 使用 Microsoft Office Online Viewer 进行在线预览
 */
export function ExcelPreviewDialog({
  open,
  onOpenChange,
  fileUrl,
  fileName = "报价方案",
}: ExcelPreviewDialogProps) {
  const [loadError, setLoadError] = useState(false);

  // 获取文件的完整 URL
  const getFullFileUrl = () => {
    // 如果是相对路径，转换为绝对路径
    if (fileUrl.startsWith("/")) {
      return `${window.location.origin}${fileUrl}`;
    }
    return fileUrl;
  };

  const fullFileUrl = getFullFileUrl();

  // Microsoft Office Online Viewer URL
  const viewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(
    fullFileUrl
  )}`;

  // 直接下载文件的 URL
  const downloadUrl = fileUrl.startsWith("/")
    ? `${window.location.origin}${fileUrl}`
    : fileUrl;

  // 重置错误状态当对话框打开时
  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) {
      setLoadError(false);
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-[95vw] w-full h-[90vh] max-h-[90vh] p-0 flex flex-col">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold">
              {fileName}
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  window.open(downloadUrl, "_blank");
                }}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                下载
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  window.open(viewerUrl, "_blank");
                }}
                className="gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                新窗口打开
              </Button>
            </div>
          </div>
        </DialogHeader>
        <div className="flex-1 overflow-hidden relative">
          {loadError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
              <AlertCircle className="w-12 h-12 text-muted-foreground" />
              <div className="text-center">
                <p className="text-lg font-semibold mb-2">无法加载预览</p>
                <p className="text-sm text-muted-foreground mb-4">
                  请尝试下载文件或在新窗口中打开
                </p>
                <div className="flex gap-2 justify-center">
                  <Button
                    variant="default"
                    onClick={() => {
                      window.open(downloadUrl, "_blank");
                    }}
                    className="gap-2"
                  >
                    <Download className="w-4 h-4" />
                    下载文件
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      window.open(viewerUrl, "_blank");
                    }}
                    className="gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    新窗口打开
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <iframe
              src={viewerUrl}
              className="w-full h-full border-0"
              title={fileName}
              allow="fullscreen"
              onError={() => setLoadError(true)}
              onLoad={(e) => {
                // 检查 iframe 是否成功加载
                try {
                  const iframe = e.target as HTMLIFrameElement;
                  // 如果 iframe 内容无法访问，可能会触发错误
                  // 这里我们依赖 onError 事件
                } catch (error) {
                  setLoadError(true);
                }
              }}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

