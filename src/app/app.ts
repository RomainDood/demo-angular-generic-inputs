import { ChangeDetectionStrategy, Component, computed, input, Signal } from '@angular/core';

type DemoInputs = {
  input1: string;
  input2: number;
};

abstract class GenericBase<TInputs extends Record<string, unknown>> {
  protected abstract readonly input1: Signal<TInputs['input1']>;
  protected abstract readonly input2: Signal<TInputs['input2']>;

  protected readonly test = computed(
    () => `${this.input1()} + ${this.input2()} = ${String(this.input1()).length + Number(this.input2())}`,
  );
}

@Component({
  selector: 'app-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <p class="eyebrow">Inherited signal inputs</p>
      <h1>Subclasses can call <code>this.input1()</code> and <code>this.input2()</code>.</h1>

      <dl>
        <div>
          <dt>input1</dt>
          <dd>{{ input1() }}</dd>
        </div>
        <div>
          <dt>input2</dt>
          <dd>{{ input2() }}</dd>
        </div>
        <div>
          <dt>computed</dt>
          <dd>{{ test() }}</dd>
        </div>
      </dl>
    </article>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ShowcaseComponent extends GenericBase<DemoInputs> {
  override readonly input1 = input.required<string>();
  override readonly input2 = input.required<number>();
}

@Component({
  selector: 'app-root',
  imports: [ShowcaseComponent],
  template: `
    <main class="shell">
      <app-showcase input1="Angular" [input2]="4" />
    </main>
  `,
  styleUrl: './app.css',
})
export class App {}
