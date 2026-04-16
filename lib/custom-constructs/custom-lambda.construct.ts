import { Construct } from 'constructs';
import { aws_lambda as lambda, BundlingOutput, DockerImage } from 'aws-cdk-lib';
import * as path from 'path';

export interface CustomLambdaFunctionProps {
  /** Name of the uv workspace package to bundle (e.g. 'create-order') */
  uvPackageName: string;
  /** Relative path from lambda-code root to the package dir (e.g. 'order-service/create-order') */
  uvPackageDir: string;
  /** Lambda handler string (e.g. 'create_order.lambda_function.lambda_handler') */
  handler: string;
  /** Lambda runtime. Defaults to PYTHON_3_14. */
  runtime?: lambda.Runtime;
  /** Lambda architecture. Defaults to X86_64. */
  architecture?: lambda.Architecture;
  /** Additional environment variables for the Lambda function */
  environment?: Record<string, string>;
}

export class CustomLambdaFunction extends Construct {
  public readonly function: lambda.Function;

  constructor(scope: Construct, id: string, props: CustomLambdaFunctionProps) {
    super(scope, id);

    const runtime = props.runtime ?? lambda.Runtime.PYTHON_3_14;
    const architecture = props.architecture ?? lambda.Architecture.X86_64;
    const dockerPlatform = architecture === lambda.Architecture.ARM_64 ? 'linux/arm64' : 'linux/amd64';
    const uvWorkspacePath = path.join(__dirname, '..', '..', 'lambda-code');

    this.function = new lambda.Function(this, 'Function', {
      runtime,
      architecture,
      handler: props.handler,
      code: lambda.Code.fromAsset(uvWorkspacePath, {
        bundling: {
          image: DockerImage.fromBuild(__dirname, {
            buildArgs: {
              IMAGE: runtime.bundlingImage.image,
            },
            platform: dockerPlatform,
          }),
          platform: dockerPlatform,
          command: [
            'bash', '-c',
            [
              // 1. Export all deps (workspace + external) to requirements.txt
              `uv export -q --frozen --no-dev --no-editable --directory ${props.uvPackageDir} -o requirements.txt`,
              // 2. Install all deps — workspace packages get built as wheels automatically
              `uv pip install --no-installer-metadata --no-compile-bytecode --no-deps -q -r ${props.uvPackageDir}/requirements.txt --target /asset-output`,
              // 3. Copy the lambda's own source code (rsync overwrites pip-installed version)
              `rsync -rLq --exclude='*.pyc' --exclude='*.md' --exclude='*.toml' --exclude='requirements.txt' ${props.uvPackageDir}/src/ /asset-output/`,
              // 4. Clean up
              `rm -f ${props.uvPackageDir}/requirements.txt`,
            ].join(' && '),
          ],
          user: 'root',
          outputType: BundlingOutput.NOT_ARCHIVED,
        },
      }),
      environment: props.environment,
    });
  }
}
