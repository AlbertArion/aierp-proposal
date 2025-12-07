interface AppendixTextProps {
  text: string;
  excelPath?: string;
}

/**
 * 附录文本组件 - 自动识别"详见 附表X《xxxxx》"格式并转换为直接下载链接
 */
export function AppendixText({ text, excelPath = "/docs/开创AI ERP MES项目报价方案-森储V1.2.xlsx" }: AppendixTextProps) {
  // 匹配"详见 附表X《xxxxx》"格式
  const regex = /详见\s*附表(\d+)《([^》]+)》/g;
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let match;
  let linkIndex = 0;

  while ((match = regex.exec(text)) !== null) {
    // 添加匹配前的文本
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    // 创建直接下载链接
    const appendixNum = match[1];
    const appendixName = match[2];
    const currentIndex = linkIndex++;

    // 确保文件路径正确编码（处理空格等特殊字符）
    // 只编码文件名部分，保留路径分隔符
    const encodedPath = excelPath.startsWith('/') 
      ? '/' + excelPath.slice(1).split('/').map(segment => encodeURIComponent(segment)).join('/')
      : excelPath.split('/').map(segment => encodeURIComponent(segment)).join('/');

    parts.push(
      <a
        key={`appendix-${appendixNum}-${currentIndex}`}
        href={encodedPath}
        download="开创AI ERP MES项目报价方案-森储V1.2.xlsx"
        className="text-primary hover:underline font-medium cursor-pointer"
      >
        详见 附表{appendixNum}《{appendixName}》
      </a>
    );

    lastIndex = regex.lastIndex;
  }

  // 添加剩余的文本
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  // 如果没有匹配到任何内容，返回原文本
  if (parts.length === 0) {
    return <span>{text}</span>;
  }

  return <>{parts}</>;
}

