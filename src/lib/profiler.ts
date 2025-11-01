/**
 * React Profiler 유틸리티
 *
 * 컴포넌트 렌더링 성능을 측정하고 로깅합니다.
 */

import { ProfilerOnRenderCallback } from 'react';

export interface ProfilerMetrics {
  id: string;
  phase: 'mount' | 'update';
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
  interactions: Set<any>;
}

/**
 * 개발 환경에서만 성능 메트릭을 콘솔에 로깅
 */
export const logProfilerMetrics: ProfilerOnRenderCallback = (
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime,
  interactions
) => {
  // 개발 환경에서만 로깅
  if (process.env.NODE_ENV !== 'development') {
    return;
  }

  const metrics: ProfilerMetrics = {
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
    interactions,
  };

  // 성능이 저하된 경우 경고 (100ms 이상)
  if (actualDuration > 100) {
    console.warn(`⚠️ Slow render detected in "${id}":`, {
      phase,
      duration: `${actualDuration.toFixed(2)}ms`,
      timestamp: new Date(startTime).toISOString(),
    });
  } else if (actualDuration > 50) {
    console.log(`🟡 Moderate render in "${id}":`, {
      phase,
      duration: `${actualDuration.toFixed(2)}ms`,
    });
  } else {
    console.log(`✅ Fast render in "${id}":`, {
      phase,
      duration: `${actualDuration.toFixed(2)}ms`,
    });
  }

  // 상세 메트릭 로깅 (옵션)
  if (process.env.REACT_APP_DEBUG === 'true') {
    console.table({
      Component: id,
      Phase: phase,
      'Actual Duration (ms)': actualDuration.toFixed(2),
      'Base Duration (ms)': baseDuration.toFixed(2),
      'Start Time': new Date(startTime).toISOString(),
      'Commit Time': new Date(commitTime).toISOString(),
    });
  }
};

/**
 * 성능 메트릭을 수집하여 배열에 저장
 * (나중에 분석용)
 */
export class PerformanceCollector {
  private metrics: ProfilerMetrics[] = [];
  private maxSize: number;

  constructor(maxSize: number = 100) {
    this.maxSize = maxSize;
  }

  /**
   * Profiler 콜백으로 사용할 수 있는 함수
   */
  collect: ProfilerOnRenderCallback = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
    interactions
  ) => {
    const metric: ProfilerMetrics = {
      id,
      phase,
      actualDuration,
      baseDuration,
      startTime,
      commitTime,
      interactions,
    };

    this.metrics.push(metric);

    // 최대 크기 초과 시 오래된 메트릭 제거
    if (this.metrics.length > this.maxSize) {
      this.metrics.shift();
    }

    // 개발 환경에서 로깅도 함께 수행
    logProfilerMetrics(id, phase, actualDuration, baseDuration, startTime, commitTime, interactions);
  };

  /**
   * 수집된 메트릭 조회
   */
  getMetrics(): ProfilerMetrics[] {
    return [...this.metrics];
  }

  /**
   * 특정 컴포넌트의 메트릭만 필터링
   */
  getMetricsByComponent(componentId: string): ProfilerMetrics[] {
    return this.metrics.filter(m => m.id === componentId);
  }

  /**
   * 평균 렌더링 시간 계산
   */
  getAverageDuration(componentId?: string): number {
    const metrics = componentId
      ? this.getMetricsByComponent(componentId)
      : this.metrics;

    if (metrics.length === 0) return 0;

    const total = metrics.reduce((sum, m) => sum + m.actualDuration, 0);
    return total / metrics.length;
  }

  /**
   * 가장 느린 렌더링 찾기
   */
  getSlowestRender(componentId?: string): ProfilerMetrics | null {
    const metrics = componentId
      ? this.getMetricsByComponent(componentId)
      : this.metrics;

    if (metrics.length === 0) return null;

    return metrics.reduce((slowest, current) =>
      current.actualDuration > slowest.actualDuration ? current : slowest
    );
  }

  /**
   * 메트릭 초기화
   */
  clear(): void {
    this.metrics = [];
  }

  /**
   * 성능 리포트 생성
   */
  generateReport(): string {
    if (this.metrics.length === 0) {
      return 'No performance metrics collected.';
    }

    const components = new Set(this.metrics.map(m => m.id));
    let report = '=== Performance Report ===\n\n';

    components.forEach(componentId => {
      const metrics = this.getMetricsByComponent(componentId);
      const avg = this.getAverageDuration(componentId);
      const slowest = this.getSlowestRender(componentId);
      const mounts = metrics.filter(m => m.phase === 'mount').length;
      const updates = metrics.filter(m => m.phase === 'update').length;

      report += `Component: ${componentId}\n`;
      report += `  Total Renders: ${metrics.length}\n`;
      report += `  Mounts: ${mounts}, Updates: ${updates}\n`;
      report += `  Average Duration: ${avg.toFixed(2)}ms\n`;
      report += `  Slowest Render: ${slowest?.actualDuration.toFixed(2)}ms (${slowest?.phase})\n`;
      report += '\n';
    });

    return report;
  }
}

/**
 * 전역 성능 수집기 인스턴스
 * (개발 도구나 테스트에서 접근 가능)
 */
export const globalPerformanceCollector = new PerformanceCollector();

// 개발 환경에서 window에 노출 (디버깅용)
if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
  (window as any).__PERFORMANCE_COLLECTOR__ = globalPerformanceCollector;
  console.log('💡 Performance collector available at window.__PERFORMANCE_COLLECTOR__');
  console.log('   - getMetrics(): 모든 메트릭 조회');
  console.log('   - generateReport(): 성능 리포트 생성');
  console.log('   - clear(): 메트릭 초기화');
}
