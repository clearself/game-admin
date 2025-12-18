export const useList = () => {
  // 设置列
  const columns = [
    {
      lang: 'columns.index',
      dataIndex: 'index',
      width: 50
    },
    {
      lang: 'background.columns.name',
      dataIndex: 'name',
      ellipsis: true
    },
    {
      lang: 'background.columns.code',
      dataIndex: 'code',
      ellipsis: true
    },
    {
      lang: 'background.columns.type',
      dataIndex: 'type',
      ellipsis: true
    },
    {
      lang: 'background.columns.createTime',
      dataIndex: 'createTime',
      ellipsis: true
    },
    {
      lang: 'columns.operation',
      dataIndex: 'operation',
      width: 120
    }
  ]

  return {
    columns
  }
}
