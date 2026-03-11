export class tools {
  static getFirst<T>(array: T[]): T | undefined {
    return array.length > 0 ? array[0] : undefined;
  }

  static filterDuplicate<T>(
    arrayA: T[],
    arrayB: T[],
    compareFn: (itemA: T, itemB: T) => boolean,
  ): T[] {
    // 如果 A 数组为空，直接返回 B 数组的副本
    if (arrayA.length === 0) {
      return [...arrayB];
    }

    // 遍历 B 数组，过滤掉与 A 数组中任何一项匹配的元素
    return arrayB.filter(itemB => {
      // 检查 B 中的当前项是否与 A 中的任何一项匹配
      // 如果 findIndex 返回 -1，说明没有找到匹配项，itemB 会被保留
      return arrayA.findIndex(itemA => compareFn(itemA, itemB)) === -1;
    });
  }

  // 辅助函数
  static formatTime = (timestamp?: number) => {
    if (!timestamp) return '';
    const seconds = Math.floor((Date.now() - timestamp * 1000) / 1000);
    if (seconds < 60) return '刚刚';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}分钟前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}小时前`;
    const days = Math.floor(hours / 24);
    return `${days}天前`;
  };

  static formatCount = (count: number) => {
    if (count < 10000) return count.toString();
    return (count / 10000).toFixed(1) + '万';
  };
}
